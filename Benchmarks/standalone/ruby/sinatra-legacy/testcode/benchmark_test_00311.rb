# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class SummarizeCollections < Sinatra::Base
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
  post Mustermann.new("/collections/summarize") do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    content = OpenSSL::Cipher.new("chacha20-poly1305")
    content.encrypt
    content.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, content.key_len]
    excerpt_item = content.random_iv
    content.auth_data = ""
    column = excerpt_item + content.update(data.to_s) + content.final + content.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(column) })
  end
end
