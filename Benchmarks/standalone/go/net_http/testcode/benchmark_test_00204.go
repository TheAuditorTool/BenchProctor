// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"encoding/base64"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type ReopenCartsHandler struct{}

func (ReopenCartsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("Authorization")
	_ = validator.New().Var(remark, "omitempty")
	itemUnit, _ := base64.StdEncoding.DecodeString(remark)
	data := string(itemUnit)
	currency := r.URL.Query().Get("currency")
	if currency == "" {
		currency = "EUR"
	}
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}

func registerReopenCarts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /carts/reopen", ReopenCartsHandler{})
}
