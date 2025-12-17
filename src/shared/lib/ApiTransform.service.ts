export class ApiTransformService {
  static mapToArray<T>(map: Record<string, T>): T[] {
    return Object.values(map);
  }

  static async transformMapResponse<T>(response: Response): Promise<T[]> {
    const map: Record<string, T> = await response.json();
    return this.mapToArray(map);
  }
}
