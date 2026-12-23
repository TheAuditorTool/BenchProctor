// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockCarts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(field)
	fragmentBlock := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(fragmentBlock, r) {
			return -1
		}
		return r
	}, field)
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

func registerLockCarts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/carts/lock", func(w http.ResponseWriter, r *http.Request) { LockCarts(w, r) })
}
