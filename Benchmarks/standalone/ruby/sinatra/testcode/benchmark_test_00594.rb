# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class TransferVendors < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    excerpt = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case excerpt
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    portion_row = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    section = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    extent = OpenSSL::Cipher::AES256.new(:CBC)
    extent.encrypt
    extent.key = portion_row
    iv = extent.random_iv
    piece = iv + extent.update(data.to_s) + extent.final
    clause_row = piece + OpenSSL::HMAC.digest("SHA256", section, piece)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(clause_row) })
  end
end
