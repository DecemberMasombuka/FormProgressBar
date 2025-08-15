import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class formProgressBar implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _progressBar: HTMLDivElement;
    private _labelDiv: HTMLDivElement;
    private _progressValue = 0;
    private _notifyOutputChanged: () => void
   
    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        // Add control initialization code
        this._container = container; // assigning the _container
        this._notifyOutputChanged = notifyOutputChanged; // assigning the notifyOutputChanged callback

        // Create progress bar element
        this._progressBar = document.createElement("div");
        this._progressBar.className = "_progressBar";
       
        this._progressBar.style.backgroundColor = context.parameters.barColor.raw || "";

        // Create label element
        this._labelDiv = document.createElement("div");
        this._labelDiv.className = "_labelDiv";

        // Append elements
        this._container.appendChild(this._progressBar);
        this._container.appendChild(this._labelDiv);
    }


    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     */
    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Add code to update control view
        // Check for completion of specific fields
        const fields = [
            context.parameters.dms_FirstNames?.raw,
            context.parameters.dms_LastName?.raw,
            context.parameters.cr672_PrimaryEmail?.raw,
            context.parameters.cr672_MobileNumber?.raw,
            context.parameters.cr672_BirthDate?.raw,
            context.parameters.cr672_CurrentAddressLine1?.raw,
            context.parameters.cr672_CurrentCity?.raw,
            context.parameters.cr672_CurrentPostalCode?.raw,
            context.parameters.cr672_HighestQualification?.raw,
            context.parameters.cr672_InstitutionName?.raw,
            context.parameters.cr672_TotalWorkExperienceYears?.raw,
            context.parameters.cr672_ApplicationScore?.raw,
            context.parameters.cr672_CurrentEmployer?.raw,
            context.parameters.cr672_GraduationYear?.raw,
            context.parameters.cr672_JobTittle?.raw,
            context.parameters.cr672_Reference1Name?.raw,
            context.parameters.cr672_Reference1Contact?.raw,

        ]

        // Count how many fields are filled
        const filledFields = fields.filter(value => value !== null && value !== undefined && value.toString().trim() !== "").length;

        // Calculate completion percentage
        this._progressValue = (filledFields / fields.length) * 100;
        const percentage = `${this._progressValue.toFixed(0)}%`;

        // Update UI
        this._progressBar.style.width = percentage;
        this._labelDiv.innerHTML = `${percentage}`;
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return {};
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
