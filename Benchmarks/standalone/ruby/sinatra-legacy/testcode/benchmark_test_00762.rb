# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class TrackWorkorders < Sinatra::Base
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
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    phrase = OpenSSL::Random.random_bytes(32)
    topic_line = OpenSSL::Cipher.new("chacha20-poly1305")
    topic_line.encrypt
    topic_line.key = phrase[0, topic_line.key_len]
    content = topic_line.random_iv
    topic_line.auth_data = ""
    sentence = content + topic_line.update(data.to_s) + topic_line.final + topic_line.auth_tag
    segment = partner.public_key.encrypt(phrase, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(segment + sentence) })
  end
end
