# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "yaml"

class SuspendPayouts < Sinatra::Base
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
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    cell_row = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if cell_row.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    passage_field, _, block_sheet = data.to_s.rpartition(".")
    sample_panel = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", cell_row, passage_field))
    unless !passage_field.empty? && block_sheet.bytesize == sample_panel.bytesize && OpenSSL.fixed_length_secure_compare(sample_panel, block_sheet)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(passage_field)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
