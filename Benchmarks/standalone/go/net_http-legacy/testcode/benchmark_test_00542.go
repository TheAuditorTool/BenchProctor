// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CloseTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	samplePiece := piece.Value
	_ = validator.New().Var(samplePiece, "omitempty")
	var posting []string
	for _, outline := range strings.Split(samplePiece, ",") {
		if outline != "" {
			posting = append(posting, outline)
		}
	}
	data := strings.Join(posting, ",")
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	w.Write(reply)
}
