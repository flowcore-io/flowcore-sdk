import { Command } from "../../common/command.ts"
import { type DataPathwayMutationResponse, DataPathwayMutationResponseSchema } from "../../contracts/data-pathways.ts"
import type { ClientError } from "../../exceptions/client-error.ts"
import { NotFoundException } from "../../exceptions/not-found.ts"
import { parseResponseHelper } from "../../utils/parse-response-helper.ts"

export interface DataPathwayUpdateMetadataInput {
  id: string
  displayName?: string | null
  description?: string | null
}

export class DataPathwayUpdateMetadataCommand extends Command<DataPathwayUpdateMetadataInput, DataPathwayMutationResponse> {
  protected override retryOnFailure: boolean = false

  protected override getMethod(): string {
    return "PATCH"
  }

  protected override getBaseUrl(): string {
    return "https://data-pathways.api.flowcore.io"
  }

  protected override getPath(): string {
    return `/api/v1/pathways/${encodeURIComponent(this.input.id)}/metadata`
  }

  protected override getBody(): Record<string, unknown> {
    const { displayName, description } = this.input
    return { displayName, description }
  }

  protected override parseResponse(rawResponse: unknown): DataPathwayMutationResponse {
    return parseResponseHelper(DataPathwayMutationResponseSchema, rawResponse)
  }

  protected override handleClientError(error: ClientError): void {
    if (error.status === 404) {
      throw new NotFoundException("DataPathway", { id: this.input.id })
    }
    throw error
  }
}
