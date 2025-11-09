import React, { useState } from 'react';
import TalentDetails from './TalentDetails';
import { useRef } from 'react';

const clientOptions = [
    'Collabera - Collabera Inc',
    'Acme Corp - Headquarters',
];

const orderTypeOptions = [
    'Group PO',
    'Individual PO',
];

const CurrencyOptions = [
    'USD -Dollars($)',
    'India - Rupees(₹)',
];

const jobTitleOptions = [
    'Application Development',
    'Website Development',
];


const BuyForm = () => {

    const [clientName, setClientName] = useState('');
    const [orderType, setOrderType] = useState('');
    const [receviedon, setReceviedon] = useState('');
    const [purchaseOrderNo, setPurchaseOrderNo] = useState('');
    const [receivedFrom, setReceivedFrom] = useState('');
    const [receivedEmail, setReceivedEmail] = useState('')
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [Currency, setcurrency] = useState('');

    //talent detail UseState

    const [jobTitle, setJobTitle] = useState('');
    const [jobId, setJobId] = useState('');
    const [jobTitle2, setJobTitle2] = useState('');
    const [jobId2, setJobId2] = useState('');
    const [contractDuration, setContractDuration] = useState('');
    const [billRate, setBillRate] = useState('');
    const [billRateCurrency, setBillRateCurrency] = useState('');
    const [stdTimeBR, setStdTimeBR] = useState('');
    const [stdTimeCurrency, setStdTimeCurrency] = useState('');
    const [overTimeBR, setOverTimeBR] = useState('');
    const [overTimeCurrency, setOverTimeCurrency] = useState('');

    // Second row state variables
    const [contractDuration2, setContractDuration2] = useState('');
    const [billRate2, setBillRate2] = useState('');
    const [billRateCurrency2, setBillRateCurrency2] = useState('');
    const [stdTimeBR2, setStdTimeBR2] = useState('');
    const [stdTimeCurrency2, setStdTimeCurrency2] = useState('');
    const [overTimeBR2, setOverTimeBR2] = useState('');
    const [overTimeCurrency2, setOverTimeCurrency2] = useState('');

    const [status, setStatus] = useState('');
    const [openField, setOpenField] = useState(null);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        
        // Validate purchase order fields
        if (!clientName) newErrors.clientName = 'Client Name is required';
        if (!orderType) newErrors.orderType = 'Purchase Order Type is required';
        if (!purchaseOrderNo) newErrors.purchaseOrderNo = 'Purchase Order No is required';
        if (!receviedon) newErrors.receviedon = 'Received On date is required';
        if (!receivedFrom) newErrors.receivedFrom = 'Received From is required';
        if (!receivedEmail) newErrors.receivedEmail = 'Email is required';
        if (!startDate) newErrors.startDate = 'Start Date is required';
        if (!endDate) newErrors.endDate = 'End Date is required';
        if (!Currency) newErrors.currency = 'Currency is required';

        // Validate talent details
        if (!jobTitle) newErrors.jobTitle = 'Job Title is required';
        if (!jobId) newErrors.jobId = 'Job ID is required';
        if (!contractDuration) newErrors.contractDuration = 'Contract Duration is required';
        if (!billRate) newErrors.billRate = 'Bill Rate is required';
        if (!billRateCurrency) newErrors.billRateCurrency = 'Bill Rate Currency is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSelect = (field, name) => {
        if (field === 'client') setClientName(name);
        else if (field === 'orderType') setOrderType(name);
        else if (field === 'currency') setcurrency(name);
        else if (field === 'jobtitle') setJobTitle(name);
        else if (field === 'jobtitle2') setJobTitle2(name);
        else if (field === 'billRateCurrency') setBillRateCurrency(name);
        else if (field === 'stdTimeCurrency') setStdTimeCurrency(name);
        else if (field === 'overTimeCurrency') setOverTimeCurrency(name);
        // Second row handlers
        else if (field === 'billRateCurrency2') setBillRateCurrency2(name);
        else if (field === 'stdTimeCurrency2') setStdTimeCurrency2(name);
        else if (field === 'overTimeCurrency2') setOverTimeCurrency2(name);

        setOpenField(null);
    };

    // Generic function to clear all inputs
    const handleClear = (e, field) => {
        e.stopPropagation();
        if (field === 'client') setClientName('');
        else if (field === 'orderType') setOrderType('');
        else if (field === 'currency') setcurrency('');
        else if (field === 'jobtitle') setJobTitle('');
        else if (field === 'jobtitle2') setJobTitle2('');
        else if (field === 'billRateCurrency') setBillRateCurrency('');
        else if (field === 'stdTimeCurrency') setStdTimeCurrency('');
        else if (field === 'overTimeCurrency') setOverTimeCurrency('');
        // Second row handlers
        else if (field === 'billRateCurrency2') setBillRateCurrency2('');
        else if (field === 'stdTimeCurrency2') setStdTimeCurrency2('');
        else if (field === 'overTimeCurrency2') setOverTimeCurrency2('');
    };

    const formData = useRef(null)
    const handleClearAll = () => {
        // Reset purchase order fields
        setClientName('');
        setOrderType('');
        setPurchaseOrderNo('');
        setReceviedon('');
        setReceivedFrom('');
        setReceivedEmail('');
        setStartDate('');
        setEndDate('');
        setcurrency('');
        // Clear all validation errors
        setErrors({});
        
        // Reset first talent detail fields
        setJobTitle('');
        setJobId('');
        setContractDuration('');
        setBillRate('');
        setBillRateCurrency('');
        setStdTimeBR('');
        setStdTimeCurrency('');
        setOverTimeBR('');
        setOverTimeCurrency('');
        
        // Reset second talent detail fields
        setJobTitle2('');
        setJobId2('');
        setContractDuration2('');
        setBillRate2('');
        setBillRateCurrency2('');
        setStdTimeBR2('');
        setStdTimeCurrency2('');
        setOverTimeBR2('');
        setOverTimeCurrency2('');
    }
    const DropdownField = ({ field, currentName, options, label, placeholder }) => {
        const isDropdownOpen = openField === field;
        const displayValue = currentName || placeholder;
        const inputTextColor = currentName ? 'black' : '#6c757d';
        const hasError = errors[field];

        return (
            <div className='col' style={{ position: 'relative' }}>
                <label htmlFor={`${field}Input`}>
                    {label} <span style={{ color: "red" }}>*</span>
                </label>
                <div className="input-group">
                    <input
                        type="text"
                        className={`form-control ${hasError ? 'is-invalid' : ''}`}
                        id={`${field}Input`}
                        readOnly
                        value={displayValue}
                        onClick={() => setOpenField(isDropdownOpen ? null : field)}
                        style={{ cursor: 'pointer', color: inputTextColor }}
                    />
                    {hasError && (
                        <div className="invalid-feedback">
                            {errors[field]}
                        </div>
                    )}

                    {currentName && (
                        <span className="input-group-text" onClick={(e) => handleClear(e, field)} style={{ cursor: 'pointer', paddingRight: '5px' }}>
                            <i className="ri-close-line" style={{ color: '#aaa', fontSize: '1.2rem' }}></i>
                        </span>
                    )}

                    <button
                        className="btn btn-outline-secondary dropdown-toggle"
                        type="button"
                        onClick={() => setOpenField(isDropdownOpen ? null : field)}
                        aria-expanded={isDropdownOpen}
                    ></button>
                </div>

                {/* Dropdown Options List */}
                {isDropdownOpen && (
                    <ul className="dropdown-menu show"
                        style={{ position: 'absolute', width: '100%', top: '100%', left: '0', zIndex: 1000 }}>
                        {options.map((option, index) => (
                            <li key={index}>
                                <a
                                    className={`dropdown-item ${option === currentName ? 'active' : ''}`}
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); handleSelect(field, option); }}
                                >
                                    {option}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        );
    };

    return (
        <>
            <div className='p-3' style={{ backgroundColor: '#f8f8f8', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-40%)', height: "100vh", width: "195vh", zIndex: "1" }}>
                <form ref={formData}>
                    <div className="container">
                        <div className="row" style={{ marginBottom: "10px" }}>


                            <DropdownField
                                field="client"
                                currentName={clientName}
                                options={clientOptions}
                                label="Client Name"
                                placeholder="Select Client"
                            />


                            <DropdownField
                                field="orderType" // Corrected to match state logic
                                currentName={orderType} // Corrected state variable
                                options={orderTypeOptions} // Corrected options variable
                                label="Purchase Order Type"
                                placeholder="Select Order Type"
                            />


                            <div className='col'>
                                <label htmlFor="Purchaseorderno">
                                    Purchase Order No <span style={{ color: "red" }}>*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.purchaseOrderNo ? 'is-invalid' : ''}`}
                                    id="Purchaseorderno"
                                    placeholder="PO Number"
                                    value={purchaseOrderNo}
                                    onChange={(e) => {
                                        setPurchaseOrderNo(e.target.value);
                                        setErrors({...errors, purchaseOrderNo: ''});
                                    }}
                                />
                                {errors.purchaseOrderNo && (
                                    <div className="invalid-feedback">
                                        {errors.purchaseOrderNo}
                                    </div>
                                )}
                            </div>

                            <div className='col'>
                                <label htmlFor="ReceivedOn">
                                    Received On<span style={{ color: "red" }}>*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.receviedon ? 'is-invalid' : ''}`}
                                    id="ReceivedOn"
                                    placeholder="Received On"
                                    value={receviedon}
                                    onChange={(e) => {
                                        setReceviedon(e.target.value);
                                        setErrors({...errors, receviedon: ''});
                                    }}
                                />
                                {errors.receviedon && (
                                    <div className="invalid-feedback">
                                        {errors.receviedon}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="row">
                            <div className='col'>
                                <label htmlFor="ReceivedFrom">
                                    Received From<span style={{ color: "red" }}>*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`form-control ${errors.receivedFrom ? 'is-invalid' : ''}`}
                                    id="ReceivedFrom"
                                    placeholder="Received From Name"
                                    value={receivedFrom}
                                    onChange={(e) => {
                                        setReceivedFrom(e.target.value);
                                        setErrors({...errors, receivedFrom: ''});
                                    }}
                                />
                                {errors.receivedFrom && (
                                    <div className="invalid-feedback">
                                        {errors.receivedFrom}
                                    </div>
                                )}
                            </div>
                            <div className='col'>
                                <label htmlFor="ReceivedFromEmailID">Email <span style={{ color: "red" }}>*</span></label>
                                <input
                                    type="email"
                                    className={`form-control ${errors.receivedEmail ? 'is-invalid' : ''}`}
                                    id="ReceivedFromEmailID"
                                    placeholder="Received From Email ID"
                                    value={receivedEmail}
                                    onChange={(e) => {
                                        setReceivedEmail(e.target.value);
                                        setErrors({...errors, receivedEmail: ''});
                                    }}
                                />
                                {errors.receivedEmail && (
                                    <div className="invalid-feedback">
                                        {errors.receivedEmail}
                                    </div>
                                )}
                            </div>
                            <div className='col'>
                                <label htmlFor="Start-Date">PO Start Date <span style={{ color: "red" }}>*</span></label>
                                <input
                                    type="date"
                                    className={`form-control ${errors.startDate ? 'is-invalid' : ''}`}
                                    id="Start-Date"
                                    placeholder="Start Date"
                                    value={startDate}
                                    onChange={(e) => {
                                        setStartDate(e.target.value);
                                        setErrors({...errors, startDate: ''});
                                    }}
                                />
                                {errors.startDate && (
                                    <div className="invalid-feedback">
                                        {errors.startDate}
                                    </div>
                                )}
                            </div>
                            <div className='col'>
                                <label htmlFor="End-Date">PO End Date <span style={{ color: "red" }}>*</span></label>
                                <input
                                    type="date"
                                    className={`form-control ${errors.endDate ? 'is-invalid' : ''}`}
                                    id="End-Date"
                                    placeholder="End Date"
                                    value={endDate}
                                    onChange={(e) => {
                                        if(e.target.value >= startDate){
                                            setEndDate(e.target.value);
                                            setErrors({...errors, endDate: ''});
                                        }
                                        else{
                                            setErrors({...errors, endDate: 'End Date cannot be before Start Date'});
                                        }
                                    }}
                                />
                                {errors.endDate && (
                                    <div className="invalid-feedback">
                                        {errors.endDate}
                                    </div>
                                )}

                            </div>

                            <DropdownField
                                field="currency"
                                currentName={Currency}
                                options={CurrencyOptions}
                                label="Currency"
                                placeholder="Select Currency"
                            />
                        </div>
                    </div>

                    <div style={{ backgroundColor: '#e9e9e9', padding: 5, display: "flex", justifyContent: "space-between", alignItems: 'center', marginTop: "15px" }}>
                        <h5 style={{ marginLeft: "15px" }}>Talent Detail</h5>
                        <h6 style={{
                            color: "gray",
                            border: '2px solid gray',
                            borderRadius: '50px',
                            textAlign: "center",
                            padding: 8,
                            marginTop: "5px",
                            cursor: "pointer"
                        }}>
                            + Add Another
                        </h6>
                    </div>

                    <div className="container">
                        {/* First Talent Detail */}
                        <TalentDetails
                            jobTitle={jobTitle}
                            jobId={jobId}
                            setJobId={setJobId}
                            jobTitleOptions={jobTitleOptions}
                            contractDuration={contractDuration}
                            setContractDuration={setContractDuration}
                            billRate={billRate}
                            setBillRate={setBillRate}
                            billRateCurrency={billRateCurrency}
                            stdTimeBR={stdTimeBR}
                            setStdTimeBR={setStdTimeBR}
                            stdTimeCurrency={stdTimeCurrency}
                            overTimeBR={overTimeBR}
                            setOverTimeBR={setOverTimeBR}
                            overTimeCurrency={overTimeCurrency}
                            CurrencyOptions={CurrencyOptions}
                            handleSelect={handleSelect}
                            openField={openField}
                            setOpenField={setOpenField}
                            testName="Monika Goyal Test"
                            testId="Test"
                        />

                        {/* Second Talent Detail */}
                        <TalentDetails
                            jobTitle={jobTitle2}
                            jobId={jobId2}
                            setJobId={setJobId2}
                            jobTitleOptions={jobTitleOptions}
                            contractDuration={contractDuration2}
                            setContractDuration={setContractDuration2}
                            billRate={billRate2}
                            setBillRate={setBillRate2}
                            billRateCurrency={billRateCurrency2}
                            stdTimeBR={stdTimeBR2}
                            setStdTimeBR={setStdTimeBR2}
                            stdTimeCurrency={stdTimeCurrency2}
                            overTimeBR={overTimeBR2}
                            setOverTimeBR={setOverTimeBR2}
                            overTimeCurrency={overTimeCurrency2}
                            CurrencyOptions={CurrencyOptions}
                            handleSelect={handleSelect}
                            openField={openField}
                            setOpenField={setOpenField}
                            testName="Shail Khatri"
                            testId="Test2"
                            isSecondRow={true}
                        />

                        {/* Submit Button */}
                        <div className="row" style={{marginTop: "30px", marginBottom: "20px"}}>
                            <div className="col" style={{display:"flex",justifyContent:"flex-end"}}>
                                <button type="button"
                                    style={{     
                                        color: "black",
                                        padding: "10px 20px",
                                        fontSize: "16px",
                                        borderRadius: "50px",
                                        border: "2px solid black",
                                        marginRight: "10px"
                                    }} 
                                    onClick={()=>
                                        handleClearAll()
                                    }> Reset</button>
                                <button
                                    type="button"
                                    style={{
                                        color: "black",
                                        padding: "10px 20px",
                                        fontSize: "16px",
                                        borderRadius: "50px",
                                        border: "2px solid black"
                                    }}
                                    onClick={() => {
                                        // Validate form before submitting
                                        if (!validateForm()) {
                                            return; // Stop if validation fails
                                        }
                                        const formData = {
                                            purchaseOrder: {
                                                clientName,
                                                orderType,
                                                purchaseOrderNo,
                                                receviedon,
                                                receivedFrom,
                                                receivedEmail,
                                                startDate,
                                                endDate,
                                                currency: Currency
                                            },
                                            talentDetails: [
                                                {
                                                    jobTitle,
                                                    jobId,
                                                    contractDuration,
                                                    billRate,
                                                    billRateCurrency,
                                                    stdTimeBR,
                                                    stdTimeCurrency,
                                                    overTimeBR,
                                                    overTimeCurrency
                                                },
                                                {
                                                    jobTitle: jobTitle2,
                                                    jobId: jobId2,
                                                    contractDuration: contractDuration2,
                                                    billRate: billRate2,
                                                    billRateCurrency: billRateCurrency2,
                                                    stdTimeBR: stdTimeBR2,
                                                    stdTimeCurrency: stdTimeCurrency2,
                                                    overTimeBR: overTimeBR2,
                                                    overTimeCurrency: overTimeCurrency2
                                                }
                                            ]
                                        };
                                        handleClearAll();
                                        console.log("Form Data:", formData);
                                    }}
                                >
                                   Save
                                </button>
                            </div>
                        </div>


                    </div>
                </form>
            </div>
        </>
    )


}

export default BuyForm