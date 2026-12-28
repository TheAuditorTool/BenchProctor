// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

type SplitShipmentsHandler struct{}

func (SplitShipmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.Header.Get("Authorization")
	_ = validator.New().Var(block, "omitempty")
	snapshotLot, _ := hex.DecodeString(block)
	data := string(snapshotLot)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerSplitShipments(serveMux *http.ServeMux) {
	serveMux.Handle("/shipments/split", SplitShipmentsHandler{})
}
