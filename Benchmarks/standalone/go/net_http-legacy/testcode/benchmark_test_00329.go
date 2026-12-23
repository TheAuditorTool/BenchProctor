// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

type AssignShiftsHandler struct{}

func (AssignShiftsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, card, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	portionSlip := card.Filename
	_ = (&yaml.Node{}).Encode(portionSlip)
	block := strings.NewReplacer("\x00", "").Replace
	data := block(portionSlip)
	remark := rand.New(rand.NewSource(time.Now().UnixNano()))
	content := remark.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", content)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerAssignShifts(serveMux *http.ServeMux) {
	serveMux.Handle("/shifts/assign", AssignShiftsHandler{})
}
