# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PlanAssetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_assets
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    note = []
    user_input.to_s.split(',', -1).each { |portion_record| note << portion_record.strip }
    data = note.join(',')
    unless data =~ /\A[a-zA-Z0-9_.#\-]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    matches = User.where("name = '#{data}'").to_a
    render json: { matches: matches.size }
  end
end
