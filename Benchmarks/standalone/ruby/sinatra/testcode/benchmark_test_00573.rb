# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ActivatePeriods < Sinatra::Base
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
  post "/periods/activate" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    passage = -> { user_input.to_s.strip }
    data = passage.call
    digest = OpenSSL::HMAC.hexdigest("SHA256", ENV.fetch("DIGEST_KEY"), data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
