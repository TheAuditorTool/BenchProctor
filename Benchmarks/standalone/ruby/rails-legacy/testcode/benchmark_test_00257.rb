# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class LockPortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_portfolios
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    panel = user_input.split(',')
    data = panel.join(' ')
    updated = ActiveRecord::Base.connection.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE users SET locked = 1 WHERE id = ?", data]))
    render json: { updated: updated }
  end
end
