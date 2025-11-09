import React from 'react';
import DropdownField from './DropdownField';

const TalentDetails = ({
    jobTitle,
    jobId,
    setJobId,
    jobTitleOptions,
    contractDuration,
    setContractDuration,
    billRate,
    setBillRate,
    billRateCurrency,
    stdTimeBR,
    setStdTimeBR,
    stdTimeCurrency,
    overTimeBR,
    setOverTimeBR,
    overTimeCurrency,
    CurrencyOptions,
    handleSelect,
    openField,
    setOpenField,
    testName,
    testId,
    isSecondRow = false
}) => {
    return (
        <>
            <div className='row' style={{ width: "50%", marginTop: "15px" }}>
                <DropdownField
                    field={isSecondRow ? "jobtitle2" : "jobtitle"}
                    currentName={jobTitle}
                    options={jobTitleOptions}
                    label="Job Title/REQ Name"
                    placeholder="Select Currency"
                    handleSelect={handleSelect}
                    openField={openField}
                    setOpenField={setOpenField}
                />
                <div className='col'>
                    <label htmlFor={isSecondRow ? "JobId2" : "JobId"}>
                        Job ID/REQ ID<span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id={isSecondRow ? "JobId2" : "JobId"}
                        placeholder="Enter ID"
                        value={jobId}
                        onChange={(e) => setJobId(e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className='row' style={{ marginTop: "25px" }}>
                <div className='col' style={{ marginTop: "10px", display: 'flex', alignItems: 'center' }}>
                    <input
                        type="checkbox"
                        id={testId}
                        style={{
                            transform: 'scale(1.3)',
                            marginRight: '7px'
                        }}
                    />
                    <label htmlFor={testId} style={{ fontSize: "18px", fontWeight: 500 }}>{testName}</label>
                </div>
            </div>

            <div className='row g-3' style={{ display: "flex", alignItems: "flex-end", gap: "10px" }}>
                <div style={{ width: "200px" }}>
                    <label htmlFor={isSecondRow ? "contractDuration2" : "contractDuration"} style={{ color: "#666", fontSize: "14px", marginBottom: "8px" }}>
                        Contract Duration
                    </label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            id={isSecondRow ? "contractDuration2" : "contractDuration"}
                            placeholder="Contract Duration"
                            value={contractDuration}
                            onChange={(e) => setContractDuration(e.target.value)}
                            style={{ color: "#999", borderRight: "none" }}
                        />
                        <span className="input-group-text" style={{ background: "white", borderLeft: "none", color: "#666" }}>Months</span>
                    </div>
                </div>

                <div style={{ width: "150px" }}>
                    <label htmlFor={isSecondRow ? "billRate2" : "billRate"} style={{ color: "#666", fontSize: "14px", marginBottom: "8px" }}>
                        Bill Rate
                    </label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            id={isSecondRow ? "billRate2" : "billRate"}
                            placeholder="Bill Rate"
                            value={billRate}
                            onChange={(e) => setBillRate(e.target.value)}
                            style={{ color: "#999", borderRight: "none" }}
                        />
                        <span className="input-group-text" style={{ background: "white", borderLeft: "none", color: "#666" }}>/hr</span>
                    </div>
                </div>

                <div style={{ width: "180px" }}>
                    <DropdownField
                        field={isSecondRow ? "billRateCurrency2" : "billRateCurrency"}
                        currentName={billRateCurrency}
                        options={CurrencyOptions}
                        label="Currency"
                        placeholder="USD - Dollars ($)"
                        handleSelect={handleSelect}
                        openField={openField}
                        setOpenField={setOpenField}
                    />
                </div>

                <div style={{ width: "150px" }}>
                    <label htmlFor={isSecondRow ? "stdTimeBR2" : "stdTimeBR"} style={{ color: "#666", fontSize: "14px", marginBottom: "8px" }}>
                        Standard Time BR
                    </label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            id={isSecondRow ? "stdTimeBR2" : "stdTimeBR"}
                            placeholder="Std. Time BR"
                            value={stdTimeBR}
                            onChange={(e) => setStdTimeBR(e.target.value)}
                            style={{ color: "#999", borderRight: "none" }}
                        />
                        <span className="input-group-text" style={{ background: "white", borderLeft: "none", color: "#666" }}>/hr</span>
                    </div>
                </div>

                <div style={{ width: "180px" }}>
                    <DropdownField
                        field={isSecondRow ? "stdTimeCurrency2" : "stdTimeCurrency"}
                        currentName={stdTimeCurrency}
                        options={CurrencyOptions}
                        label="Currency"
                        placeholder="USD - Dollars ($)"
                        handleSelect={handleSelect}
                        openField={openField}
                        setOpenField={setOpenField}
                    />
                </div>

                <div style={{ width: "150px" }}>
                    <label htmlFor={isSecondRow ? "overTimeBR2" : "overTimeBR"} style={{ color: "#666", fontSize: "14px", marginBottom: "8px" }}>
                        Over Time BR
                    </label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            id={isSecondRow ? "overTimeBR2" : "overTimeBR"}
                            placeholder="Over Time BR"
                            value={overTimeBR}
                            onChange={(e) => setOverTimeBR(e.target.value)}
                            style={{ color: "#999", borderRight: "none" }}
                        />
                        <span className="input-group-text" style={{ background: "white", borderLeft: "none", color: "#666" }}>/hr</span>
                    </div>
                </div>

                <div style={{ width: "180px" }}>
                    <DropdownField
                        field={isSecondRow ? "overTimeCurrency2" : "overTimeCurrency"}
                        currentName={overTimeCurrency}
                        options={CurrencyOptions}
                        label="Currency"
                        placeholder="USD - Dollars ($)"
                        handleSelect={handleSelect}
                        openField={openField}
                        setOpenField={setOpenField}
                    />
                </div>
            </div>
        </>
    );
};

export default TalentDetails;