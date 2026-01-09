import { Constants } from "./Constants";
import { PokemonDTO } from "./Pokemon";

export enum APIError {
  EmptyData = "EMPTY_DATA",
  WrongEncoding = "WRONG_ENCODING",
  BadResponse = "BAD_RESPONSE",
  BadStatusCode = "BAD_STATUS_CODE",
}

export class NetworkClient {
  private baseURL = Constants.apiBaseURL;
  private apiVersion = Constants.apiVersion;
  private endpoint = Constants.pokemonEndpoint;

  async requestJSON(pokemon: number): Promise<PokemonDTO> {
    const url = `${this.baseURL}/${this.apiVersion}/${this.endpoint}/${pokemon}`;
    
    try {
      const response = await fetch(url);
      
      if (response.status !== 200) {
        throw new Error(APIError.BadStatusCode);
      }
      
      if (!response.ok) {
        throw new Error(APIError.BadResponse);
      }
      
      const data: PokemonDTO = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error(APIError.BadResponse);
    }
  }
}
