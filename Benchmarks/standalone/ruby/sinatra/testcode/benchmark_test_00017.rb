# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class EstimateCredits < Sinatra::Base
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
  post "/credits/estimate" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    note = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if note.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    notice_piece, _, sample = data.to_s.rpartition(".")
    excerpt = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", note, notice_piece))
    unless !notice_piece.empty? && sample.bytesize == excerpt.bytesize && OpenSSL.fixed_length_secure_compare(excerpt, sample)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    JSON.parse(notice_piece, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
