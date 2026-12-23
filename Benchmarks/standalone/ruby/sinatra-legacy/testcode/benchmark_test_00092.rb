# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ExtendSurveys < Sinatra::Base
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
    user_input = request.env["HTTP_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    column = OpenSSL::Random.random_bytes(32)
    element_page = OpenSSL::HMAC.digest("SHA256", column, "enc")
    segment = OpenSSL::HMAC.digest("SHA256", column, "mac")
    portion = OpenSSL::Cipher::AES.new(256, :CBC)
    portion.encrypt
    portion.key = element_page
    phrase = portion.random_iv
    piece_field = phrase + portion.update(data.to_s) + portion.final
    content = piece_field + OpenSSL::HMAC.digest("SHA256", segment, piece_field)
    row = partner.public_key.encrypt(column, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(row + content) })
  end
end
