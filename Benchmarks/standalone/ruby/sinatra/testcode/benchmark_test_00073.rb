# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class TallyTeams < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    row = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    fragment_slip = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    remark_part = OpenSSL::Cipher::AES256.new(:CBC)
    remark_part.encrypt
    remark_part.key = row
    paragraph_entry = remark_part.random_iv
    quote_item = paragraph_entry + remark_part.update(data.to_s) + remark_part.final
    phrase_sheet = quote_item + OpenSSL::HMAC.digest("SHA256", fragment_slip, quote_item)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(phrase_sheet) })
  end
end
