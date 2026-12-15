# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PlanDispatches < Sinatra::Base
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
  post "/dispatches/plan" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    hasher = OpenSSL::Digest.new("MD5")
    hasher.update(user_input.to_s)
    digest = hasher.hexdigest
    content_type :json
    JSON.generate({ digest: digest })
  end
end
