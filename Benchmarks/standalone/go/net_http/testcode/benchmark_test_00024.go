// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"
	"os"
	"strconv"
)

type ReserveBatchesHandler struct{}

func (ReserveBatchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	textPart := record.Value
	decodedBytes, _ := base64.StdEncoding.DecodeString(textPart)
	data := string(decodedBytes)
	proc, err := os.StartProcess("/bin/sh", []string{"sh", "-c", "echo " + data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	procState, err := proc.Wait()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"exit": strconv.Itoa(procState.ExitCode())})
}

func registerReserveBatches(serveMux *http.ServeMux) {
	serveMux.Handle("POST /batches/reserve", ReserveBatchesHandler{})
}
