
  const handleSort = (key) => {
    console.log('Sorting by:', key);
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    localStorage.setItem('searchState', JSON.stringify({
      formData,
      results,
      total,
      page,
      rowsPerPage,
      sortConfig: { key, direction }
    }));
  };

  const sortedResults = [...results].sort((a, b) => {
    const aValue = a[sortConfig.key] ?? '';
    const bValue = b[sortConfig.key] ?? '';
    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const handleMenuClick = (event) => {
    console.log('Menu clicked');
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    console.log('Menu closed');
    setAnchorEl(null);
  };

  const handleSearch = () => {
    if (isSearchDisabled) {
      console.log('Search disabled: no criteria provided');
      setError(translations[effectiveLanguage]?.searchCriteriaError || translations.EN.searchCriteriaError);
      return;
    }
    if (formRef.current) {
      console.log('Submitting form via search button');
      formRef.current.requestSubmit();
    }
    handleMenuClose();
  };

  const handleBack = () => {
    console.log('Navigating back to /dashboard');
    setSidebarVisible(true);
    navigate('/dashboard', { replace: true });
    handleMenuClose();
  };

  const handleRowClick = (drugid, drname) => {
    console.log('Row clicked for drugid:', drugid);
    localStorage.setItem('searchState', JSON.stringify({
      formData,
      results,
      total,
      page,
      rowsPerPage,
      sortConfig
    }));
    navigate(`/drug/packages/${drugid}`, { state: { drname } });
  };

  const handleDetailsClick = (drugid, drname, event) => {
    event.stopPropagation();
    console.log('Details button clicked for drugid:', drugid);
    localStorage.setItem('searchState', JSON.stringify({
      formData,
      results,
      total,
      page,
      rowsPerPage,
      sortConfig
    }));
    navigate(`/drug/packages/${drugid}`, { state: { drname } });
  };

  const handlePageChange = (event, newPage) => {
    console.log('Changing page to:', newPage);
    setPage(newPage);
    localStorage.setItem('searchState', JSON.stringify({
      formData,
      results,
      total,
      page: newPage,
      rowsPerPage,
      sortConfig
    }));
    handleSearch();
  };

  const handleRowsPerPageChange = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    console.log('Changing rows per page to:', newRowsPerPage);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    localStorage.setItem('searchState', JSON.stringify({
      formData,
      results,
      total,
      page: 1,
      rowsPerPage: newRowsPerPage,
      sortConfig
    }));
    handleSearch();
  };

  return (
    <>
      {loading ? (
        <Typography>{translations[effectiveLanguage]?.loading || translations.EN.loading}</Typography>
      ) : (
        <Box sx={{ p: 2, maxWidth: 1200, mx: 'auto', position: 'relative' }}>
          <Button
            variant="outlined"
            color="success"
            size="large"
            onClick={handleMenuClick}
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              fontWeight: 'bold',
              fontSize: '1.5rem',
              minWidth: '48px',
              height: '48px',
              padding: 0
            }}
          >
            ⋮
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleSearch} disabled={isSearchDisabled}>
              {translations[effectiveLanguage]?.searchButton || translations.EN.searchButton}
            </MenuItem>
            <MenuItem onClick={handleClear}>
              {translations[effectiveLanguage]?.clearButton || translations.EN.clearButton}
            </MenuItem>
            <MenuItem onClick={handleBack}>
              {translations[effectiveLanguage]?.backButton || translations.EN.backButton}
            </MenuItem>
          </Menu>
          <Typography variant="h4" gutterBottom>
            {translations[effectiveLanguage]?.searchTitle || translations.EN.searchTitle}
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <form ref={formRef} onSubmit={handleSubmit}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Tooltip title={translations[effectiveLanguage]?.drugNameTooltip || translations.EN.drugNameTooltip}>
                <Autocomplete
                  options={drugOptions}
                  getOptionLabel={(option) => option.label || ''}
                  value={drugOptions.find(option => option.label === formData.drname) || null}
                  onChange={handleDrugAutocompleteChange}
                  onInputChange={handleDrugInputChange}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={translations[effectiveLanguage]?.drugNameLabel || translations.EN.drugNameLabel}
                      sx={{ m: 1, minWidth: 300 }}
                      inputProps={{ ...params.inputProps, style: { textTransform: 'uppercase' } }}
                    />
                  )}
                  sx={{ m: 1, minWidth: 300 }}
                  noOptionsText={translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}
                />
              </Tooltip>
              <Tooltip title={translations[effectiveLanguage]?.statusTooltip || translations.EN.statusTooltip}>
                <TextField
                  label={translations[effectiveLanguage]?.statusLabel || translations.EN.statusLabel}
                  name="drstatus"
                  select
                  value={formData.drstatus}
                  onChange={handleChange}
                  sx={{ m: 1, minWidth: 200 }}
                >
                  <MenuItem value="">
                    <em>{translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}</em>
                  </MenuItem>
                  {statusOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                  ))}
                </TextField>
              </Tooltip>
              <Tooltip title={translations[effectiveLanguage]?.formTooltip || translations.EN.formTooltip}>
                <TextField
                  label={translations[effectiveLanguage]?.formLabel || translations.EN.formLabel}
                  name="FORM"
                  select
                  value={formData.FORM}
                  onChange={handleChange}
                  sx={{ m: 1, minWidth: 200 }}
                >
                  <MenuItem value="">
                    <em>{translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}</em>
                  </MenuItem>
                  {formOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                  ))}
                </TextField>
              </Tooltip>
              <Tooltip title={translations[effectiveLanguage]?.drtypeTooltip || translations.EN.drtypeTooltip}>
                <TextField
                  label={translations[effectiveLanguage]?.drtypeLabel || translations.EN.drtypeLabel}
                  name="drtype"
                  select
                  value={formData.drtype}
                  onChange={handleChange}
                  sx={{ m: 1, minWidth: 200 }}
                >
                  <MenuItem value="">
                    <em>{translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}</em>
                  </MenuItem>
                  {drtypeOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                  ))}
                </TextField>
              </Tooltip>
              <Tooltip title={translations[effectiveLanguage]?.applicprocTooltip || translations.EN.applicprocTooltip || 'Application Procedure'}>
                <TextField
                  label={translations[effectiveLanguage]?.applicprocLabel || translations.EN.applicprocLabel || 'Application Procedure'}
                  name="applicproc"
                  select
                  value={formData.applicproc}
                  onChange={handleChange}
                  sx={{ m: 1, minWidth: 200 }}
                >
                  <MenuItem value="">
                    <em>{translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}</em>
                  </MenuItem>
                  {applicprocOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                  ))}
                </TextField>
              </Tooltip>
              <Tooltip title={translations[effectiveLanguage]?.atcTooltip || translations.EN.atcTooltip}>
                <Autocomplete
                  options={atcOptions}
                  getOptionLabel={(option) => option.label || ''}
                  onChange={handleAutocompleteChange('atccode')}
                  onInputChange={handleAtcInputChange}
                  freeSolo={false}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={translations[effectiveLanguage]?.atcLabel || translations.EN.atcLabel}
                      sx={{ m: 1, minWidth: 300 }}
                      inputProps={{ ...params.inputProps, style: { textTransform: 'uppercase' } }}
                    />
                  )}
                  sx={{ m: 1, minWidth: 300 }}
                  value={atcOptions.find(option => option.value === formData.atccode) || null}
                  noOptionsText={translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}
                />
              </Tooltip>
              <Tooltip title={translations[effectiveLanguage]?.substancsTooltip || translations.EN.substancsTooltip}>
                <Autocomplete
                  options={substancsOptions}
                  getOptionLabel={(option) => option.label || ''}
                  onChange={handleAutocompleteChange('substancs')}
                  onInputChange={handleSubstancsInputChange}
                  freeSolo={true}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={translations[effectiveLanguage]?.substancsLabel || translations.EN.substancsLabel}
                      sx={{ m: 1, minWidth: 300 }}
                      inputProps={{ ...params.inputProps, style: { textTransform: 'uppercase' } }}
                    />
                  )}
                  sx={{ m: 1, minWidth: 300 }}
                  value={substancsOptions.find(option => option.value === formData.substancs) || null}
                  noOptionsText={translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}
                />
              </Tooltip>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Tooltip title={translations[effectiveLanguage]?.companyTooltip || translations.EN.companyTooltip}>
                  <Autocomplete
                    options={companyOptions}
                    getOptionLabel={(option) => option.label || ''}
                    value={companyValue}
                    onChange={handleAutocompleteChange('company')}
                    onInputChange={(event, newInputValue) => setCompanyInput(newInputValue)}
                    freeSolo={true}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={translations[effectiveLanguage]?.companyLabel || translations.EN.companyLabel}
                        sx={{ m: 1, minWidth: 400 }}
                      />
                    )}
                    sx={{ m: 1, minWidth: 400 }}
                    renderOption={(props, option) => (
                      <li {...props} key={option.value}>{option.label}</li>
                    )}
                    noOptionsText={translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}
                  />
                </Tooltip>
                <Tooltip title={translations[effectiveLanguage]?.cotypeTooltip || translations.EN.cotypeTooltip}>
                  <TextField
                    label={translations[effectiveLanguage]?.cotypeLabel || translations.EN.cotypeLabel}
                    name="cotype"
                    select
                    value={formData.cotype}
                    onChange={handleChange}
                    disabled={!formData.company}
                    sx={{ m: 1, minWidth: 200 }}
                  >
                    <MenuItem value="">
                      <em>{translations[effectiveLanguage]?.noneSelected || translations.EN.noneSelected}</em>
                    </MenuItem>
                    {cotypeOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                    ))}
                  </TextField>
                </Tooltip>
              </Box>
            </Box>
          </form>
          {results.length > 0 ? (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                {translations[effectiveLanguage]?.resultsFound.replace('{total}', total) || translations.EN.resultsFound.replace('{total}', total)}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="body2" component="span">
                    {translations[effectiveLanguage]?.rowsPerPage || translations.EN.rowsPerPage}
                  </Typography>
                  <Select
                    value={rowsPerPage}
                    onChange={handleRowsPerPageChange}
                    sx={{ ml: 1, minWidth: 80 }}
                  >
                    <MenuItem value={5}>5</MenuItem>
                    <MenuItem value={10}>10</MenuItem>
                    <MenuItem value={20}>20</MenuItem>
                  </Select>
                </Box>
                <Box>
                  {results.length > 0 && (
                    <Tooltip title={translations[effectiveLanguage]?.exportToExcelTooltip || translations.EN.exportToExcelTooltip}>
                      <IconButton
                        color="primary"
                        onClick={handleExportToExcel}
                        sx={{ mr: 2 }}
                      >
                        <Description />
                      </IconButton>
                    </Tooltip>
                  )}
                  <Pagination
                    count={Math.ceil(total / rowsPerPage)}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                  />
                </Box>
              </Box>
              <Table sx={{ mt: 2, border: 1, borderColor: 'divider', boxShadow: 3 }}>
                <TableHead>
                  <TableRow sx={{ backgroundColor: 'primary.main', color: 'common.white' }}>
                    <TableCell>
                      <TableSortLabel
                        active={sortConfig.key === 'drugid'}
                        direction={sortConfig.key === 'drugid' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('drugid')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.drugIdColumn || translations.EN.drugIdColumn}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell sx={{ minWidth: 300 }}>
                      <TableSortLabel
                        active={sortConfig.key === 'drname'}
                        direction={sortConfig.key === 'drname' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('drname')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.drugNameColumn || translations.EN.drugNameColumn}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell>
                      <TableSortLabel
                        active={sortConfig.key === 'drstatus'}
                        direction={sortConfig.key === 'drstatus' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('drstatus')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.statusColumn || translations.EN.statusColumn}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell>
                      <TableSortLabel
                        active={sortConfig.key === 'form'}
                        direction={sortConfig.key === 'form' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('form')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.formColumn || translations.EN.formColumn}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell>
                      <TableSortLabel
                        active={sortConfig.key === 'drtype'}
                        direction={sortConfig.key === 'drtype' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('drtype')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.drtypeColumn || translations.EN.drugIdColumn}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell sx={{ minWidth: 200 }}>
                      <TableSortLabel
                        active={sortConfig.key === 'atccode'}
                        direction={sortConfig.key === 'atccode' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('atccode')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.atcColumn || translations.EN.atcColumn}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell sx={{ minWidth: 200 }}>
                      <TableSortLabel
                        active={sortConfig.key === 'substancs'}
                        direction={sortConfig.key === 'substancs' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('substancs')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.substancsLabel || translations.EN.substancsLabel}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell sx={{ minWidth: 300 }}>
                      <TableSortLabel
                        active={sortConfig.key === 'company'}
                        direction={sortConfig.key === 'company' ? sortConfig.direction : 'asc'}
                        onClick={() => handleSort('company')}
                        sx={{ color: 'common.white', '&:hover': { color: 'common.white' } }}
                      >
                        {translations[effectiveLanguage]?.companyColumn || translations.EN.companyColumn}
                      </TableSortLabel>
                    </TableCell>
                    <TableCell sx={{ color: 'common.white' }}>
                      {translations[effectiveLanguage]?.detailsLabel || translations.EN.detailsLabel}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sortedResults.map((row, index) => (
                    <TableRow
                      key={`${row.drugid}-${index}`}
                      sx={{
                        '&:hover': { backgroundColor: 'action.hover' },
                        '&:nth-of-type(odd)': { backgroundColor: 'action.disabledBackground' },
                        cursor: 'pointer'
                      }}
                      onClick={() => handleRowClick(row.drugid, row.drname)}
                    >
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider' }}>
                        {row.drugid || translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider', minWidth: 300 }}>
                        {row.drname || translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider' }}>
                        {row.drstatus || translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider' }}>
                        {row.form || translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider' }}>
                        {row.drtype || translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider', minWidth: 200 }}>
                        {row.atccode ? `${row.atccode} - ${row.atcdescr || row.atccode}` : translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider', minWidth: 200 }}>
                        {row.substancs || translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell sx={{ borderRight: 1, borderColor: 'divider', minWidth: 300 }}>
                        {row.company || translations[effectiveLanguage]?.notAvailable || translations.EN.notAvailable}
                      </TableCell>
                      <TableCell>
                        <Tooltip title={translations[effectiveLanguage]?.detailsTooltip || translations.EN.detailsTooltip || 'View Package Details'}>
                          <IconButton
                            color="primary"
                            onClick={(e) => handleDetailsClick(row.drugid, row.drname, e)}
                          >
                            <Description />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Pagination
                  count={Math.ceil(total / rowsPerPage)}
                  page={page}
                  onChange={handlePageChange}
                  color="primary"
                />
              </Box>
            </Box>
          ) : error ? (
            <Alert severity="error">{error}</Alert>
          ) : null}
        </Box>
      )}
    </>
  );
});

export default Search;