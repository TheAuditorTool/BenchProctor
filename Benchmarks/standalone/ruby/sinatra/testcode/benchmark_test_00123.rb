# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class MergeBalances < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    chunk = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if chunk.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    field_line, _, excerpt = data.to_s.rpartition(".")
    clause = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", chunk, field_line))
    unless !field_line.empty? && excerpt.bytesize == clause.bytesize && OpenSSL.fixed_length_secure_compare(clause, excerpt)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(field_line)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
