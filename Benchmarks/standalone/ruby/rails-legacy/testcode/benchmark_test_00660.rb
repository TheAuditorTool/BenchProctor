# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PublishMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_milestones
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    element = []
    user_input.to_s.split(',', -1).each { |topic_record| element << topic_record.strip }
    data = element.join(',')
    user = User.find_by(id: data)
    render json: { user: user }
  end
end
