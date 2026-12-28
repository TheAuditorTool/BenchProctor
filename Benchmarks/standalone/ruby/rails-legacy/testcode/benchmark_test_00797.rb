# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class NotifyProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_projects
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    memo = []
    user_input.to_s.split(',', -1).each { |text_line| memo << text_line.strip }
    data = memo.join(',')
    processed = data.to_s.gsub("<script", "&lt;script")
    render inline: "<p><%= raw comment %></p>", locals: { comment: processed }
  end
end
