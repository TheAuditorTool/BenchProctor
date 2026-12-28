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
	"strings"
)

func TransferDeliveries(w http.ResponseWriter, r *http.Request) {
	var sheet string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TransferDeliveries").Scan(&sheet)
	data := sheet
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slotBatch := make([]byte, 16)
	rand.Read(slotBatch)
	detail := hmac.New(sha256.New, keyHash[:])
	detail.Write(slotBatch)
	listing, err := rc4.NewCipher(detail.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(data))
	listing.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(slotBatch, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}

func StoreTransferDeliveries(w http.ResponseWriter, r *http.Request) {
	phrase := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TransferDeliveries", phrase); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
