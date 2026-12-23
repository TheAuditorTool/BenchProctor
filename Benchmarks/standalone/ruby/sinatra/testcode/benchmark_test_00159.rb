# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class DetailCarts < Sinatra::Base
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
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    hasher = OpenSSL::HMAC.new(ENV.fetch("DIGEST_KEY"), "SHA256")
    user_input.to_s.each_char.each_slice(4096) { |chunk| hasher << chunk.join }
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end
