# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class SchedulePartners < Sinatra::Base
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
  post "/partners/schedule" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    segment = OpenSSL::Random.random_bytes(32)
    tile_sheet = OpenSSL::Cipher::AES256.new(:GCM)
    tile_sheet.encrypt
    tile_sheet.key = segment[0, tile_sheet.key_len]
    row = tile_sheet.random_iv
    tile_sheet.auth_data = ""
    portion = row + tile_sheet.update(data.to_s) + tile_sheet.final + tile_sheet.auth_tag
    column = partner.public_key.encrypt(segment, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(column + portion) })
  end
end
