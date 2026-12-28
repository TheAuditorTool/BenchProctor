# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi/escape"

class LockPackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_packages
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = CGI.unescape(user_input)
    slot_slip = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + slot_slip.to_s) }
    render json: { logged: true }
  end
end
