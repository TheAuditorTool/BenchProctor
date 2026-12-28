# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendRostersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_rosters
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    heading = lambda do |segment_entry|
      segment_entry.to_s.strip
    end
    data = heading.call(user_input)
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\Ahttps?:\/\/(api\.intra\.net|cdn\.railscdn\.org).*\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    response.set_header("Location", data)
    head :found
  end
end
