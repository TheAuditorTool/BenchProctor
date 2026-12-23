# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open-uri"

class ReconcileDeliveries < Sinatra::Base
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
  post Mustermann.new("/deliveries/reconcile") do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    content = { value: user_input.to_s }
    data = content[:value]
    body = URI.open("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, read_timeout: 10, &:read)
    content_type :json
    JSON.generate({ size: body.bytesize })
  end
end
