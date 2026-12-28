// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PauseShipmentsHandler struct{}

func (PauseShipmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	quoteLeaf := r.Header.Get("Referer")
	_ = validator.New().Var(quoteLeaf, "omitempty")
	var slotBatch strings.Builder
	fmt.Fprintf(&slotBatch, "%s", quoteLeaf)
	data := slotBatch.String()
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	var fieldPiece int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), recordID).Scan(&fieldPiece)
	if fieldPiece == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerPauseShipments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shipments/pause", PauseShipmentsHandler{})
}
