# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class LockMenus < Sinatra::Base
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
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    subject = ->(page_slip) { page_slip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = subject.call(user_input)
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\Ahttps?:\/\/(api\.intra\.net|cdn\.railscdn\.org).*\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    headers["Refresh"] = "0; url=" + data.to_s
    halt 200
  end
end
