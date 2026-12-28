# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class PinCoupons < Sinatra::Base
  enable :sessions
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
  post "/coupons/pin" do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    posting = []
    user_input.to_s.split(',', -1).each { |notice_part| posting << notice_part.strip }
    data = posting.join(',')
    peer_field_value = (request.env["HTTP_X_NEXT"] || "/orders").to_s
    sample = peer_field_value.to_s
    unless sample.start_with?("/") && !sample.start_with?("//") && !sample.include?("\\") && !sample.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_next] = sample
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    content_type :html
    page
  end
end
