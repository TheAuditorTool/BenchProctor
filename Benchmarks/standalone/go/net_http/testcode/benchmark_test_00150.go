// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
)

func BenchmarkTest00150(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	form := submissionForm{payload: multipartValue}
	data := form.payload
	r = r.WithContext(context.WithValue(r.Context(), ctxKeyData, data))
}
