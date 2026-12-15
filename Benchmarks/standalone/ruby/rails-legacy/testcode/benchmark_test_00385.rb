# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"

class PlanCollectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_collections
    user_input = request.referer.to_s
    data = user_input ? user_input : ''
    processed = Shellwords.escape(data)
    pid = Process.spawn("ping -c 1 -- " + processed)
    _, status = Process.wait2(pid)
    render json: { exit_status: status.exitstatus }
  end
end
