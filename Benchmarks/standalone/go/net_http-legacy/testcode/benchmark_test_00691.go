// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"

	"gopkg.in/yaml.v3"
)

type PrioritizeProductsHandler struct{}

func (PrioritizeProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(panel)
	draftLeaf := context.WithValue(context.Background(), ctxKey("request_value"), panel)
	data, _ := draftLeaf.Value(ctxKey("request_value")).(string)
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPrioritizeProducts(serveMux *http.ServeMux) {
	serveMux.Handle("/products/prioritize", PrioritizeProductsHandler{})
}
