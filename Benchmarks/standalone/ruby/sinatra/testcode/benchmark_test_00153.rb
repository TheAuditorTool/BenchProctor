# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PriceVendors < Sinatra::Base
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
  post "/vendors/price" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    topic = -> { user_input.to_s.strip }
    data = topic.call
    sheet_group = OpenSSL::Cipher::AES.new(256, :ECB)
    sheet_group.encrypt
    sheet_group.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    excerpt = sheet_group.update(data.to_s) + sheet_group.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(excerpt) })
  end
end
