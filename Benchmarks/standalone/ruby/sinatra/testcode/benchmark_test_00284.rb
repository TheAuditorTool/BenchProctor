# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PriceLeads < Sinatra::Base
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
  post "/leads/price" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    page = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    section_panel = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    chunk_panel = OpenSSL::Cipher::AES256.new(:CBC)
    chunk_panel.encrypt
    chunk_panel.key = page
    tile_field = chunk_panel.random_iv
    cell_card = tile_field + chunk_panel.update(data.to_s) + chunk_panel.final
    element_part = cell_card + OpenSSL::HMAC.digest("SHA256", section_panel, cell_card)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(element_part) })
  end
end
