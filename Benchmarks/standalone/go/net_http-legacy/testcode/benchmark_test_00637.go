// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

type PlanJobsHandler struct{}

func (PlanJobsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	summary := make([]byte, 16)
	rand.Read(summary)
	panelBlock := hmac.New(sha256.New, keyHash[:])
	panelBlock.Write(summary)
	panel, err := rc4.NewCipher(panelBlock.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(forwardedIP))
	panel.XORKeyStream(cipherOut, []byte(forwardedIP))
	cipherOut = append(summary, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerPlanJobs(serveMux *http.ServeMux) {
	serveMux.Handle("/jobs/plan", PlanJobsHandler{})
}
