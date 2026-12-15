# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"

class ListInvoices < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    reader = -> { user_input.to_s.strip }
    data = reader.call
    body = URI.open("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s), ssl_verify_mode: OpenSSL::SSL::VERIFY_NONE, read_timeout: 10, &:read)
    content_type :json
    JSON.generate({ size: body.bytesize })
  end
end
