# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReviewCoupons < Sinatra::Base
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
  post Mustermann.new("/coupons/review") do
    user_input = request.env["HTTP_REFERER"].to_s
    data = "#{user_input}"
    unless data =~ /\A[\w\s.$()\/-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
