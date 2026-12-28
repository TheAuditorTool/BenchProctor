# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class LockListings < Sinatra::Base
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
  post "/listings/lock" do
    user_input = params[:q].to_s
    data = user_input.to_s[0, 1_048_576]
    remark = data.to_s
    unless remark.start_with?("/") && !remark.start_with?("//") && !remark.include?("\\") && !remark.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    response.redirect(remark, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
