# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "digest"

class PlanProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_projects
    user_input = request.headers["Accept"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    digest = Digest::MD5.hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
