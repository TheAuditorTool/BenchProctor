# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ReservePackages < Sinatra::Base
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
    data = "%s" % user_input
    detail = OpenSSL::Cipher::AES.new(256, :GCM)
    detail.encrypt
    detail.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    passage_field = detail.random_iv
    piece = passage_field + detail.update(data.to_s) + detail.final + detail.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(piece) })
  end
end
