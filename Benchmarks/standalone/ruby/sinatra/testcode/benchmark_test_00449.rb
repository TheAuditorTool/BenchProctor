# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class NotifyPrescriptions < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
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
