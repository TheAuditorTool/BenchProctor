# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReconcileSuppliers < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = params[:multipart_field].to_s
    text = { "value" => user_input }
    data = text.fetch("value", "")
    peer_field_value = (request.env["HTTP_X_RATIO"] || "0.5").to_s
    column_row = Float(peer_field_value, exception: false).to_s
    $stderr.puts("action=" + data.to_s)
    content_type :json
    JSON.generate({ ratio: column_row, logged: true })
  end
end
