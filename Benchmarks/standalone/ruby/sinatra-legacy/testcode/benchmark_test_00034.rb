# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ReserveDepartments < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |extent| extent.provided? && extent.basic? ? extent.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    pid = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end
end
