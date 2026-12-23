// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type FinalizeTermsHandler struct{}

func (FinalizeTermsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	part := r.FormValue("multipart_field")
	_ = validator.New().Var(part, "omitempty")
	stripLine := strings.Split(part, ",")
	for i, clause := range stripLine {
		stripLine[i] = strings.TrimSpace(clause)
	}
	data := strings.Join(stripLine, ",")
	avatar := r.Header.Get("X-Avatar")
	if avatar == "" {
		avatar = "https://cdn.gocdn.net/avatars/default.png"
	}
	snapshot, err := url.Parse(avatar)
	if err != nil || snapshot.User != nil || strings.ContainsAny(avatar, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	memoSlip := snapshot.Port()
	if memoSlip == "" {
		switch snapshot.Scheme {
		case "https":
			memoSlip = "443"
		case "http":
			memoSlip = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(snapshot.Scheme + "://" + snapshot.Hostname() + ":" + memoSlip) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(avatar); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerFinalizeTerms(serveMux *http.ServeMux) {
	serveMux.Handle("/terms/finalize", FinalizeTermsHandler{})
}
