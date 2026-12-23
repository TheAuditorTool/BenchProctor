# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "digest"

class SubmitProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_projects
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    { value: user_input } => { value: data }
    digest = Digest(:MD5).hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
