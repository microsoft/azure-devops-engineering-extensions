import { Artifact } from "azure-devops-node-api/interfaces/ReleaseInterfaces";
import { LinkHelper } from "../helpers/LinkHelper";
import { PipelineConfiguration } from "../../config/pipeline/PipelineConfiguration";

export class ArtifactViewModelWrapper {
  public ArtifactViewModel: ArtifactViewModel[];
}

export class ArtifactViewModel {
  public ArtifactDefinitionUrl: string;
  public BranchName: string;
  public BuildSummaryUrl: string;
  public Name: string;
  public Version: string;
  public IsPrimary: boolean;

  constructor(artifact: Artifact, config: PipelineConfiguration) {
    this.Version = this.getArtifactInfo(artifact, "version");
    this.BranchName = this.getArtifactInfo(artifact, "branch");
    this.Name = artifact.alias;
    this.IsPrimary = artifact.isPrimary;

    if (artifact.definitionReference != null) {
      if (artifact.definitionReference.artifactSourceDefinitionUrl != null &&
        artifact.definitionReference.artifactSourceDefinitionUrl.id != null) {
        this.ArtifactDefinitionUrl = artifact.definitionReference.artifactSourceDefinitionUrl.id;
      }

      if (artifact.definitionReference.artifactSourceVersionUrl != null &&
        artifact.definitionReference.artifactSourceVersionUrl.id != null) {
        this.BuildSummaryUrl = artifact.definitionReference.artifactSourceVersionUrl.id;
      }
    }
  }

  private getArtifactInfo(artifact: Artifact, key: string): string {
    const sourceRef = artifact.definitionReference[key];
    return sourceRef == null ? null : sourceRef.name;
  }
}