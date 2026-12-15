// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReassignProposalsHandler struct{}

func (ReassignProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(multipartValue)
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var carry uint32
		recipientCount, carry = bits.Add32(recipientCount, 1, 0)
		if carry != 0 {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"queued": recipientCount})
}

func registerReassignProposals(serveMux *http.ServeMux) {
	serveMux.Handle("/proposals/reassign", ReassignProposalsHandler{})
}
