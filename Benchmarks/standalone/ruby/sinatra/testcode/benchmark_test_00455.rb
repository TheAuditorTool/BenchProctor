# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"
require "open3"

class ShowBatches < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |detail| detail.provided? && detail.basic? ? detail.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    snapshot_group = Shellwords.escape(data)
    hosts = Open3.popen3("getent hosts -- " + snapshot_group.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    content_type :json
    JSON.generate({ hosts: hosts })
  end
end
