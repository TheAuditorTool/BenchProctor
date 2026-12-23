# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PrioritizeTerms < Sinatra::Base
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
    excerpt = OpenSSL::Cipher::AES.new(256, :ECB)
    excerpt.encrypt
    excerpt.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    quote_extent = excerpt.update(data.to_s) + excerpt.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(quote_extent) })
  end
end
