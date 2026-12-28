# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReassignPackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_packages
    user_input = cookies[:session_token].to_s
    data = "%s" % user_input
    IO.popen(["sh", "-c", "echo " + data], &:read)
    render json: { status: "ok" }
  end
end
