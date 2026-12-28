// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"gopkg.in/yaml.v3"
)

func TransferDiscounts(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	data := acceptForm(submissionForm{payload: pathValue, size: len(pathValue)})
	var remark float64
	if _, err := fmt.Sscanf(data, "%f", &remark); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	slotLeaf := strconv.FormatFloat(remark, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", slotLeaf))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
