# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class MergeReviews < Sinatra::Base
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
  post "/reviews/merge" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    notice = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if notice.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    caption_extent, _, excerpt = data.to_s.rpartition(".")
    clause = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", notice, caption_extent))
    unless !caption_extent.empty? && excerpt.bytesize == clause.bytesize && OpenSSL.fixed_length_secure_compare(clause, excerpt)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    JSON.parse(caption_extent, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
