# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class LockCampaigns < Sinatra::Base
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
  post "/" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |posting| posting.provided? && posting.basic? ? posting.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    peer_field_value = (request.env["HTTP_X_VERBOSE"] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    session[:last_verbose] = peer_parsed_bool
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    output = IO.popen(["ruby", "-e", data.to_s], &:read)
    content_type :json
    JSON.generate({ output: output })
  end
end
