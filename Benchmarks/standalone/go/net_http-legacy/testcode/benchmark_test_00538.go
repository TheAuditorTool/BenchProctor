// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"io"
	"net/http"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

type ActivateWarehousesHandler struct{}

func (ActivateWarehousesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(topic)
	panelItem := context.WithValue(context.Background(), ctxKey("request_value"), topic)
	data, _ := panelItem.Value(ctxKey("request_value")).(string)
	digest, _ := blake2b.New256(nil)
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerActivateWarehouses(serveMux *http.ServeMux) {
	serveMux.Handle("/warehouses/activate", ActivateWarehousesHandler{})
}
