// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ExtendProgramsHandler struct{}

func (ExtendProgramsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	clauseStack := record.Value
	_, _ = bson.Marshal(bson.M{"value": clauseStack})
	var data string
	if len(clauseStack) > 0 {
		data = clauseStack
	} else {
		data = "default"
	}
	detail := "/var/app/data"
	draft := filepath.Clean(filepath.Join(detail, data))
	if draft != detail && !strings.HasPrefix(draft, detail+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	os.WriteFile(draft, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendPrograms(serveMux *http.ServeMux) {
	serveMux.Handle("POST /programs/extend", ExtendProgramsHandler{})
}
